#!/usr/bin/env python3
"""Buat public/qr.png dari link referral (isi LINK). Kontras tinggi, modul gelap di atas krem.
Pakai: python scripts/make_qr.py
"""
import os
import qrcode

LINK = 'https://freebuff.com/?ref=ref-94e67501-def7-444f-979a-eba58fe4bb04&via=rewards_link'
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'qr.png')

qr = qrcode.QRCode(version=None, error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=14, border=2)
qr.add_data(LINK)
qr.make(fit=True)
img = qr.make_image(fill_color='#080B14', back_color='#F2FFE2').convert('RGB')
img.save(OUT)
print('OK', OUT, img.size, 'v' + str(qr.version))
