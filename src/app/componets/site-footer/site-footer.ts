import { Component } from '@angular/core';
import { STORE } from '../../config/store';
import { CHAT_LINK } from '../../utils/order';

@Component({
  selector: 'app-site-footer',
  styleUrl: './site-footer.scss',
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  protected readonly store = STORE;
  protected readonly chatLink = CHAT_LINK;
  protected readonly year = new Date().getFullYear();
}
