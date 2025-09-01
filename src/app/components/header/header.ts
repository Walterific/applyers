import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, ElementRef, Renderer2 } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontIconsService } from '../../services/fonticons.services';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FontAwesomeModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit, OnDestroy {
  currentTime: Date = new Date();
  location = 'Manila, Philippines';
  isMenuOpen = false;
  isDarkMode = false;
  private resizeListener: () => void;

  constructor(
    private fontIconsService: FontIconsService,
    private renderer: Renderer2,
    private hostElement: ElementRef
  ) {
    this.resizeListener = this.handleResize.bind(this);
  }

  ngOnInit() {
    window.addEventListener('resize', this.resizeListener);
    this.loadTheme();
  }

  ngOnDestroy() {
    window.removeEventListener('resize', this.resizeListener);
  }

  private handleResize() {
    if (window.innerWidth > 767 && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  private loadTheme() {
    const savedTheme = localStorage.getItem('selected-theme');
    const mainElement = document.querySelector('main');
    console.log('Loading theme:', savedTheme, 'Main element:', mainElement);
    if (savedTheme === 'dark' && mainElement) {
      this.isDarkMode = true;
      this.renderer.addClass(mainElement, 'dark-theme');
      console.log('Dark theme applied');
    }
  }

  toggleTheme() {
    const mainElement = document.querySelector('main');
    console.log('Toggling theme, main element:', mainElement);

    if (mainElement) {
      this.isDarkMode = !this.isDarkMode;
      if (this.isDarkMode) {
        this.renderer.addClass(mainElement, 'dark-theme');
        localStorage.setItem('selected-theme', 'dark');
        console.log('Dark theme enabled');
      } else {
        this.renderer.removeClass(mainElement, 'dark-theme');
        localStorage.setItem('selected-theme', 'light');
        console.log('Light theme enabled');
      }
    } else {
      console.error('Main element not found!');
    }
  }

  get formattedTime(): string {
    return this.currentTime.toLocaleTimeString("en-US", {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
   });
  }

  get faBars() {
    return this.fontIconsService.faBars;
  }

  get faX() {
    return this.fontIconsService.faX;
  }

  get faHouse() {
    return this.fontIconsService.faHouse;
  }

  get faCheckDouble() {
    return this.fontIconsService.faCheckDouble;
  }

  get faDiagramProject() {
    return this.fontIconsService.faDiagramProject;
  }

  get faPhone() {
    return this.fontIconsService.faPhone;
  }

  get faGithub() {
    return this.fontIconsService.faGithub;
  }

  get faLinkedin() {
    return this.fontIconsService.faLinkedin;
  }

  get faTwitter() {
    return this.fontIconsService.faTwitter;
  }

  get faInstagram() {
    return this.fontIconsService.faInstagram;
  }

  get faMoon() {
    return this.fontIconsService.faMoon;
  }

  get faSun() {
    return this.fontIconsService.faSun;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
