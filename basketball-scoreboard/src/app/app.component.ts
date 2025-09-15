import { Component, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ScoreboardComponent } from './scoreboard/scoreboard.component';
import { TimerComponent } from './timer/timer.component';
import { GameService } from './services/game.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ScoreboardComponent, TimerComponent],
  template: `
    <div class="app-container" (click)="onUserInteraction()">
      <audio #backgroundMusic loop>
        <source src="assets/videoplayback.mp3" type="audio/mpeg">
      </audio>
      <audio #chicharraSound>
        <source src="assets/Chicharra-de-Basquet-Efecto-de-Sonido-_mejorado_.mp3" type="audio/mpeg">
      </audio>
      <h1>Basketball Scoreboard</h1>
      <div class="audio-notice" *ngIf="!audioStarted">
        🔊 Haz clic en cualquier lugar para activar la música de fondo
      </div>
      <app-timer (quarterEnded)="onQuarterEnded()" (winnerShown)="onWinnerShown()" (winnerClosed)="onWinnerClosed()"></app-timer>
      <app-scoreboard #scoreboard></app-scoreboard>
    </div>
  `,
  styles: [`
    .app-container {
      padding: 20px;
      text-align: center;
    }
    
    h1 {
      color: #333;
      margin-bottom: 30px;
    }
    
    .audio-notice {
      background: #ffeb3b;
      color: #333;
      padding: 10px;
      border-radius: 5px;
      margin: 10px 0;
      font-size: 14px;
      cursor: pointer;
    }
  `]
})
export class AppComponent implements OnInit {
  @ViewChild('scoreboard') scoreboard!: ScoreboardComponent;
  @ViewChild('backgroundMusic') backgroundMusic!: any;
  @ViewChild('chicharraSound') chicharraSound!: any;
  title = 'basketball-scoreboard';
  audioStarted = false;

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    // Initialize game when app starts
    this.gameService.initializeGame();
    
    // Try to play audio after a short delay
    setTimeout(() => {
      this.playBackgroundMusic();
    }, 1000);
  }

  playBackgroundMusic(): void {
    if (this.backgroundMusic && this.backgroundMusic.nativeElement) {
      const audio = this.backgroundMusic.nativeElement;
      audio.volume = 0.15;
      audio.play().catch((error: any) => {
        console.log('Audio autoplay blocked by browser. Click anywhere to enable music.');
      });
    }
  }

  onUserInteraction(): void {
    if (!this.audioStarted) {
      this.playBackgroundMusic();
      this.audioStarted = true;
    }
  }

  onQuarterEnded(): void {
    // This method is called when the timer reaches 0
    // The timer component will automatically advance to the next quarter
    console.log('Quarter ended - timer will auto-advance');
  }

  onWinnerShown(): void {
    // Pause background music and play chicharra sound once
    if (this.backgroundMusic && this.backgroundMusic.nativeElement) {
      this.backgroundMusic.nativeElement.pause();
    }
    
    if (this.chicharraSound && this.chicharraSound.nativeElement) {
      const chicharra = this.chicharraSound.nativeElement;
      chicharra.currentTime = 0; // Reset to beginning
      chicharra.loop = false; // Ensure it only plays once
      chicharra.volume = 0.7; // Higher volume for effect
      chicharra.play().catch((error: any) => {
        console.log('Chicharra sound failed to play:', error);
      });
    }
  }

  onWinnerClosed(): void {
    // Resume background music when winner modal is closed
    if (this.backgroundMusic && this.backgroundMusic.nativeElement && this.audioStarted) {
      this.backgroundMusic.nativeElement.play().catch((error: any) => {
        console.log('Background music failed to resume:', error);
      });
    }
  }
}
