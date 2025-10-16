import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-absensi',
  templateUrl: './absensi.page.html',
  imports: [IonicModule, CommonModule, RouterModule],
})
export class AbsensiPage {
  photo: string | null = null;
  waktuAbsensi: string | null = null;
  stream: MediaStream | null = null;

  constructor(private toastController: ToastController) {}

  // Mulai kamera laptop
  async startCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.getElementById('video') as HTMLVideoElement;
      video.srcObject = this.stream;
      await video.play();
    } catch (err) {
      console.error('Gagal akses kamera:', err);
      const toast = await this.toastController.create({
        message: 'Gagal akses kamera!',
        duration: 2000,
        color: 'danger',
      });
      toast.present();
    }
  }

  // Ambil foto dari video
  capturePhoto() {
    const video = document.getElementById('video') as HTMLVideoElement;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0);
    this.photo = canvas.toDataURL('image/jpeg');
    this.waktuAbsensi = new Date().toLocaleString();
  }

  // Simpan absensi ke localStorage
  async simpanAbsensi() {
    if (!this.photo) {
      const toast = await this.toastController.create({
        message: 'Ambil foto terlebih dahulu!',
        duration: 2000,
        color: 'warning',
      });
      toast.present();
      return;
    }

    const absensi = {
      foto: this.photo,
      waktu: this.waktuAbsensi,
    };

    const riwayat = JSON.parse(localStorage.getItem('riwayatAbsensi') || '[]');
    riwayat.push(absensi);
    localStorage.setItem('riwayatAbsensi', JSON.stringify(riwayat));

    const toast = await this.toastController.create({
      message: 'Absensi berhasil disimpan!',
      duration: 2000,
      color: 'success',
    });
    toast.present();

    // Reset
    this.photo = null;
    this.waktuAbsensi = null;
  }

  // Stop kamera saat tidak dipakai
  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
  }
}
