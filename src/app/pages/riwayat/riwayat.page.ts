import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-riwayat',
  templateUrl: './riwayat.page.html',
  imports: [IonicModule, CommonModule],
})
export class RiwayatPage {
  checkIn = localStorage.getItem('checkIn');
  checkOut = localStorage.getItem('checkOut');
}
