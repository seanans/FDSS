import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NewsComponent } from './pages/news/news.component';
import { FeedbackComponent } from './pages/feedback/feedback.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },           // Головна сторінка (index.html)
  { path: 'news', component: NewsComponent },       // Новини культури (culture-news.html)
  { path: 'feedback', component: FeedbackComponent }, // Зворотній зв'язок (feedback.html)
  { path: '**', redirectTo: '' }                    // Перенаправлення на головну при помилці
];
