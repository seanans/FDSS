import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent {
  formData = {
    fullname: '',
    email: '',
    age: null,
    education: '',
    purpose: '',
    details: '',
    consent: false
  };

  isTooltipActive = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Дані форми відправлено:', this.formData);
      alert('Дякуємо! Ваше повідомлення успішно відправлено.');
      form.reset();
    } else {
      alert('Будь ласка, заповніть усі обов\'язкові поля коректно.');
    }
  }
}
