import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontIconsService } from '../../services/fonticons.services';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-side-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FontAwesomeModule],
  templateUrl: './side-navbar.html',
  styleUrl: './side-navbar.css'
})
export class SideNavbar {
  constructor(private fontIconsService: FontIconsService) {}

  get faHouse() {
    return this.fontIconsService.faHouse;
  }

  get faDouble() {
    return this.fontIconsService.faBars;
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

  get faX() {
    return this.fontIconsService.faX;
  }

  get faBars() {
    return this.fontIconsService.faBars;
  }
  
}

