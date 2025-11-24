import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {distinctUntilChanged, Subject, Subscription} from 'rxjs';
import { debounceTime } from 'rxjs/operators';

interface NewsItem {
  id?: string;
  title: string;
  image: string;
  description: string;
  author: string;
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent implements OnInit, OnDestroy {
  searchTerm: string = '';
  filteredList: NewsItem[] = [];

  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  attentionOpacity = 0;
  attentionText = ' Увага!';
  private attentionInterval: any;
  private attentionTimeout: any;

  newsList: NewsItem[] = [
    {
      id: 'museum',
      title: 'Національний музей історії України відкрив нову експозицію',
      image: 'assets/images/museum.jpg',
      description: 'У Національному музеї історії України відкрилася виставка, присвячена археологічним знахідкам останніх п\'яти років. Експозиція включає понад 200 артефактів.',
      author: 'Мельник Оксана Петрівна'
    },
    {
      id: 'film',
      title: 'Український фільм отримав нагороду на міжнародному кінофестивалі',
      image: 'assets/images/film.jpg',
      description: 'Стрічка режисера Сергія Лозниці "Відлуння" здобула Гран-прі на кінофестивалі в Роттердамі. Фільм розповідає про долю українських біженців.',
      author: 'Мельник Оксана Петрівна'
    },
    {
      id: 'opera',
      title: 'Київський оперний театр представив прем\'єру опери "Наталка Полтавка"',
      image: 'assets/images/opera.jpg',
      description: 'Національна опера України презентувала оновлену постановку класичної опери Миколи Лисенка. Режисером виступив французький майстер П\'єр Дюбуа.',
      author: 'Шевченко Ірина Михайлівна'
    },
    {
      id: 'art',
      title: 'У Львові відкрився новий центр сучасного мистецтва',
      image: 'assets/images/art-center.jpg',
      description: 'Галерея "Простір ідей" стала платформою для молодих художників. Перша виставка об\'єднала роботи 30 митців з різних регіонів України.',
      author: 'Мельник Оксана Петрівна'
    },
    {
      title: 'Український письменник номінований на Нобелівську премію',
      image: 'assets/images/writer.jpg',
      description: 'Андрій Курков увійшов до короткого списку претендентів на Нобелівську премію з літератури. Його роман "Сірий бджоляр" переведено 37 мовами.',
      author: 'Коваль Петро Андрійович'
    },
    {
      title: 'Одеський кінофестиваль оголосив програму',
      image: 'assets/images/odessa-festival.jpg',
      description: 'XXIII Одеський міжнародний кінофестиваль представить 120 фільмів з 40 країн світу. Захід триватиме з 15 по 22 липня.',
      author: 'Мельник Оксана Петрівна'
    },
    {
      title: 'Реставрація Софії Київської виходить на фінальний етап',
      image: 'assets/images/sofia.jpg',
      description: 'Завершено реставрацію фресок XI століття в головному храмі заповідника. Роботи тривали три роки за підтримки ЮНЕСКО.',
      author: 'Шевченко Ірина Михайлівна'
    },
    {
      title: 'Український гурт виступить на фестивалі Glastonbury',
      image: 'assets/images/band.jpg',
      description: 'Електронний колектив "Onuka" отримав запрошення на легендарний британський фестиваль. Виступ заплановано на головній сцені 24 червня.',
      author: 'Мельник Оксана Петрівна'
    },
    {
      title: 'Міністерство культури запустило програму підтримки театрів',
      image: 'assets/images/theater.jpg',
      description: 'Держава виділить 500 мільйонів гривень на модернізацію регіональних театрів. Програма охопить 45 закладів по всій Україні.',
      author: 'Коваль Петро Андрійович'
    },
    {
      title: 'Бібліотека імені Вернадського оцифрувала рідкісні рукописи',
      image: 'assets/images/library.jpg',
      description: 'Завершено оцифрування колекції з 5000 рукописів XVI-XVIII століть. Доступ до архіву відкрито в онлайн-режимі для дослідників.',
      author: 'Шевченко Ірина Михайлівна'
    }
  ];

  ngOnInit() {
    this.filteredList = this.newsList;

    // Налаштування пошуку
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(200),
      distinctUntilChanged(),
    ).subscribe(searchText => {
      this.performFilter(searchText);
    });
  }

  onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value.trim() === '') {
      this.performFilter('');
    } else {
      this.searchSubject.next(value);
    }
  }

  performFilter(query: string) {
    const cleanQuery = query.trim().toUpperCase();

    if (!cleanQuery) {
      this.filteredList = this.newsList;
    } else {
      this.filteredList = this.newsList.filter(news =>
        news.title.toUpperCase().includes(cleanQuery)
      );
    }
  }

  ngOnDestroy() {
    this.searchSubscription?.unsubscribe();
  }
}
