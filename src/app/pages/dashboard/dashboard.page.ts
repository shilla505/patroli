import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  imports: [IonicModule, CommonModule, RouterModule],
})
export class DashboardPage {
  constructor(private router: Router) {}

  tugasPatroli = [
    { lokasi: 'Gudang Utama', waktu: '07:00 - 08:00' },
    { lokasi: 'Area Parkir', waktu: '09:00 - 10:00' },
    { lokasi: 'Kantor Depan', waktu: '11:00 - 12:00' },
  ];

  buatLaporanpatroli() {
    this.router.navigate(['/laporan']);
  }
}
