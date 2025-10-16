import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-laporan',
  templateUrl: './laporan.page.html',
  imports: [IonicModule, FormsModule, CommonModule],
})
export class LaporanPage {
  laporan = {
    lokasi: '',
    keterangan: '',
  };
  pesan = '';

  kirimLaporan() {
    if (this.laporan.lokasi && this.laporan.keterangan) {
      this.pesan = 'Laporan berhasil dikirim!';
      this.laporan = { lokasi: '', keterangan: '' };
    } else {
      this.pesan = 'Harap isi semua data!';
    }
  }
}
