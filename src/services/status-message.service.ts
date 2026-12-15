import { Injectable } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';
import { MessageType } from '../enums/MessageType';

@Injectable({
  providedIn: 'root',
})
export class StatusMessageService {
  messages: IMessage[] = [];
  private nextId: number = 0;

  addMessage(text: string, type: MessageType): void {
    const msg: IMessage = {
      id: this.nextId++,
      text,
      type,
    };
    this.messages.unshift(msg);
    setTimeout(() => this.closeMessage(msg.id), 5000);
  }

  closeMessage(id: number): void {
    this.messages = this.messages.filter((message: IMessage) => message.id !== id);
  }
}
