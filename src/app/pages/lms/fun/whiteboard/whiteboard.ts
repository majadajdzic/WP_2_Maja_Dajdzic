import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MailPopup } from '../mail-popup/mail-popup';
import { saveAsPDF, sendByEmail } from '../fun-utils.utils';

@Component({
  standalone: true,
  imports: [CommonModule, MailPopup],
  templateUrl: './whiteboard.html',
  styleUrl: './whiteboard.css'
})
export class Whiteboard implements AfterViewInit {

  @ViewChild('canvas', { static: true })
  canvas!: ElementRef<HTMLCanvasElement>;

  ctx!: CanvasRenderingContext2D;
  drawing = false;
  showPopup = false;

  ngAfterViewInit() {
    const canvas = this.canvas.nativeElement;
    this.ctx = canvas.getContext('2d')!;

    canvas.width = 800;
    canvas.height = 400;

    this.ctx.lineWidth = 3;
    this.ctx.lineCap = 'round';
    this.ctx.strokeStyle =
      getComputedStyle(document.documentElement)
        .getPropertyValue('--theme-color');
  }

  startDraw(event: MouseEvent) {
    this.drawing = true;
    this.ctx.beginPath();
    this.ctx.moveTo(event.offsetX, event.offsetY);
  }

  draw(event: MouseEvent) {
    if (!this.drawing) return;
    this.ctx.lineTo(event.offsetX, event.offsetY);
    this.ctx.stroke();
  }

  stopDraw() {
    this.drawing = false;
  }

  clear() {
    this.ctx.clearRect(0, 0, 800, 400);
  }

  savePDF() {
    saveAsPDF();
  }

  openMail() {
    this.showPopup = true;
  }

  send(email: string) {
    sendByEmail('Whiteboard content', email);
    this.showPopup = false;
  }

  close() {
    this.showPopup = false;
  }
}

