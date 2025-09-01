import { Injectable } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faHouse, faBars, faCheckDouble, faDiagramProject, faPhone, faX, faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

@Injectable({
  providedIn: 'root',
})
export class FontIconsService {
  faHouse = faHouse;
  faBars = faBars;
  faCheckDouble = faCheckDouble;
  faDiagramProject = faDiagramProject;
  faPhone = faPhone;
  faX = faX;
  faMoon = faMoon;
  faSun = faSun;
  
  // Brand icons
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faTwitter = faTwitter;
  faInstagram = faInstagram;

  constructor(private library: FaIconLibrary) {
    this.library.addIcons(
      faHouse, 
      faBars, 
      faCheckDouble, 
      faDiagramProject, 
      faPhone, 
      faX,
      faMoon,
      faSun,
      faGithub,
      faLinkedin,
      faTwitter,
      faInstagram
    );
  }
}
