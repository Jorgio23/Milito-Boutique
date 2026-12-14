import { Component } from '@angular/core';
import { CHAT_LINK } from '../../utils/order';

@Component({
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly chatLink = CHAT_LINK;
}
