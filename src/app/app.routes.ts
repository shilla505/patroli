import { Routes } from '@angular/router';
import { LoginPage } from './pages/login/login.page';
import { DashboardPage } from './pages/dashboard/dashboard.page';
import { AbsensiPage } from './pages/absensi/absensi.page';
import { RiwayatPage } from './pages/riwayat/riwayat.page';
import { LaporanPage } from './pages/laporan/laporan.page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPage },
  { path: 'dashboard', component: DashboardPage },
  { path: 'absensi', component: AbsensiPage },
  { path: 'riwayat', component: RiwayatPage },
   { path: 'laporan', component: LaporanPage },
];
