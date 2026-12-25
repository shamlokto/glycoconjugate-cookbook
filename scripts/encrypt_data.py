#!/usr/bin/env python3
"""Encrypt data/protocols.json and data/sources.json for client-side Web Crypto decryption.

Format matches sham-reading-hub:
  PBKDF2-HMAC-SHA256 (150,000 iterations) -> 64 bytes
    [0:32]  AES-256-CBC encryption key
    [32:64] HMAC-SHA256 authentication key (MAC over iv || ciphertext)

Usage:
  COOKBOOK_PASSWORD=... python3 scripts/encrypt_data.py
"""
import base64
import getpass
import hashlib
import hmac
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
ITERATIONS = 150000
OPENSSL = "/opt/homebrew/bin/openssl"
if not Path(OPENSSL).exists():
    OPENSSL = "openssl"

TARGETS = [
    ("protocols.json", "protocols.enc.json"),
    ("sources.json", "sources.enc.json"),
]


def derive_keys(password: str, salt: bytes, iterations: int):
    raw = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, iterations, dklen=64)
    return raw[:32], raw[32:64]


def aes_cbc_encrypt(key: bytes, iv: bytes, plaintext: bytes) -> bytes:
    proc = subprocess.run(
        [OPENSSL, "enc", "-aes-256-cbc", "-K", key.hex(), "-iv", iv.hex(), "-nosalt"],
        input=plaintext,
        capture_output=True,
        check=True,
    )
    return proc.stdout


def aes_cbc_decrypt(key: bytes, iv: bytes, ciphertext: bytes) -> bytes:
    proc = subprocess.run(
        [OPENSSL, "enc", "-d", "-aes-256-cbc", "-K", key.hex(), "-iv", iv.hex(), "-nosalt"],
        input=ciphertext,
        capture_output=True,
        check=True,
    )
    return proc.stdout


def encrypt_file(src: Path, dst: Path, password: str) -> None:
    plaintext = src.read_bytes()
    # Validate valid JSON before encrypting
    json.loads(plaintext.decode("utf-8"))

    salt = os.urandom(16)
    iv = os.urandom(16)
    enc_key, mac_key = derive_keys(password, salt, ITERATIONS)
    ct = aes_cbc_encrypt(enc_key, iv, plaintext)
    mac = hmac.new(mac_key, iv + ct, hashlib.sha256).digest()

    blob = {
        "v": 1,
        "iter": ITERATIONS,
        "salt": base64.b64encode(salt).decode("ascii"),
        "iv": base64.b64encode(iv).decode("ascii"),
        "mac": base64.b64encode(mac).decode("ascii"),
        "ct": base64.b64encode(ct).decode("ascii"),
    }
    dst.write_text(json.dumps(blob, separators=(",", ":")), encoding="utf-8")

    # Round-trip self-test
    check = json.loads(dst.read_text(encoding="utf-8"))
    s2 = base64.b64decode(check["salt"])
    iv2 = base64.b64decode(check["iv"])
    mac2 = base64.b64decode(check["mac"])
    ct2 = base64.b64decode(check["ct"])
    ek2, mk2 = derive_keys(password, s2, check["iter"])
    expected_mac = hmac.new(mk2, iv2 + ct2, hashlib.sha256).digest()
    if not hmac.compare_digest(mac2, expected_mac):
        raise RuntimeError(f"HMAC verification failed for {dst.name}")
    pt2 = aes_cbc_decrypt(ek2, iv2, ct2)
    if pt2 != plaintext:
        raise RuntimeError(f"Round-trip plaintext mismatch for {dst.name}")
    print(f"Encrypted {src.name} ({len(plaintext):,} B) -> {dst.name} ({dst.stat().st_size:,} B) [round-trip OK]")


def main() -> None:
    password = os.environ.get("COOKBOOK_PASSWORD", "").strip()
    if not password:
        if sys.stdin.isatty():
            password = getpass.getpass("Enter cookbook password: ").strip()
        else:
            raise RuntimeError("Set COOKBOOK_PASSWORD environment variable.")
    if not password:
        raise RuntimeError("Password must not be empty.")

    for src_name, dst_name in TARGETS:
        src = DATA_DIR / src_name
        if not src.exists():
            raise FileNotFoundError(f"Missing source file: {src}")
        encrypt_file(src, DATA_DIR / dst_name, password)


if __name__ == "__main__":
    main()
