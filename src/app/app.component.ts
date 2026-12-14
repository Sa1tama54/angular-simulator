import { Component, inject } from '@angular/core';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import './training';
import { Color } from '../enums/Color';
import { IFeatureItem } from '../interfaces/IFeatureItem';
import { FormsModule } from '@angular/forms';
import { ILocation } from '../interfaces/ILocation';
import { IPopularDestination } from '../interfaces/IPopularDestination';
import { IBlogPost } from '../interfaces/IBlogPost';
import { StatusMessageService } from '../services/status-message.service';
import { MessageType } from '../enums/MessageType';

type HeaderMode = 'date' | 'clicker';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РУМТИБЕТ';
  selectedLocation: string = '';
  selectedMemberOption: string = '';
  dateValue: string = '';
  currentDateTime: string = '';
  counter: number = 0;
  mode: HeaderMode = 'date';
  liveInputValue: string = '';
  isLoading: boolean = true;
  private LAST_VISIT_KEY: string = 'lastVisitDate';
  private VISIT_COUNT_KEY: string = 'visitCount';
  private lastVisitDate: string | null = localStorage.getItem(this.LAST_VISIT_KEY);
  private visitCount: number = Number(localStorage.getItem(this.VISIT_COUNT_KEY)) + 1;
  protected readonly statusMessageService: StatusMessageService = inject(StatusMessageService);
  protected readonly MessageType = MessageType;

  locations: ILocation[] = [
    {
      id: 1,
      value: 'mountains',
      name: 'Кавказские горы',
    },
    {
      id: 2,
      value: 'altay',
      name: 'Алтай',
    },
  ];

  memberOptions: string[] = ['1 человек', '2 человека', '3 человека', '4 человека'];

  features: IFeatureItem[] = [
    {
      id: 1,
      icon: 'guide-icon',
      title: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      id: 2,
      icon: 'security-icon',
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      id: 3,
      icon: 'price-icon',
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
  ];

  galleryImages: { name: string; alt: string }[] = [
    { name: 'turquoise-river-canyon', alt: 'Бирюзовая река в каньоне' },
    { name: 'traveler-on-cliff', alt: 'Путешественник на обрыве' },
    { name: 'snowmobile-in-mountains', alt: 'Снегоход в горах' },
    { name: 'mineral-stream-mountains', alt: 'Минеральный ручей в горах' },
  ];

  popularDestinations: IPopularDestination[] = [
    {
      image: 'mountain-lake',
      alt: 'Озеро возле гор',
      title: 'Озеро возле гор',
      description: 'романтическое приключение',
      price: '480',
      rating: '4.9',
    },
    {
      image: 'starry-mountain-night',
      alt: 'Ночь в горах',
      title: 'Ночь в горах',
      description: 'в компании друзей',
      price: '500',
      rating: '4.5',
    },
    {
      image: 'mountain-rock-formation',
      alt: 'Растяжка в горах',
      title: 'Растяжка в горах',
      description: 'для тех, кто заботится о себе',
      price: '230',
      rating: '5.0',
    },
  ];

  blogPosts: IBlogPost[] = [
    {
      date: '2023-04-01',
      image: 'italian-coastal-village',
      alt: 'Побережье Италии',
      title: 'Красивая Италия, какая она в реальности?',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      date: '2023-04-01',
      image: 'airplane-wing-above-clouds',
      alt: 'Крыло самолета над облаками',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
    },
    {
      date: '2023-04-01',
      image: 'sunlit-italian-street',
      alt: 'Улица итальянского города',
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
    },
    {
      date: '2023-04-01',
      image: 'taj-mahal',
      alt: 'Тадж-Махал',
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
    },
  ];

  constructor() {
    this.simulateLoading();
    this.isPrimaryColor(Color.Red);
    this.isPrimaryColor(Color.Black);
    this.saveLastVisitDate();
    this.saveVisitCount();
    this.startTimer();
  }

  setMode(mode: HeaderMode): void {
    this.mode = mode;
  }

  private simulateLoading(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  private getCurrentDate(): string {
    return new Date().toLocaleString('ru-RU');
  }

  private startTimer(): void {
    this.currentDateTime = this.getCurrentDate();

    setInterval(() => {
      this.currentDateTime = this.getCurrentDate();
    }, 1000);
  }

  private isPrimaryColor(color: Color): boolean {
    const primaryColors: Color[] = [Color.Red, Color.Green, Color.Blue];
    return primaryColors.includes(color);
  }

  private saveLastVisitDate(): void {
    localStorage.setItem(this.LAST_VISIT_KEY, this.getCurrentDate());
  }

  private saveVisitCount(): void {
    localStorage.setItem(this.VISIT_COUNT_KEY, String(this.visitCount));
  }
}
