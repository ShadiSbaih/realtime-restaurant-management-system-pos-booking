import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Search } from 'lucide-angular';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-reusable-search',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  template: `
    <div class="relative w-full group" [ngClass]="className">
      <div class="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none text-mute group-focus-within:text-primary transition-colors">
        <lucide-icon [img]="Search" class="size-4.5"></lucide-icon>
      </div>
      <input
        type="text"
        [placeholder]="'Search ' + title + '...'"
        [ngModel]="search"
        (ngModelChange)="onSearchChange($event)"
        class="w-full bg-surface-card border border-hairline rounded-full pl-11 pr-4 py-3 text-body-md text-ink placeholder:text-mute focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm hover:shadow-md transition-all duration-300"
      />
    </div>
  `
})
export class ReusableSearchComponent implements OnInit, OnDestroy {
  @Input() search: string = '';
  @Input() title: string = 'Item';
  @Input() className: string = '';
  @Input() debounceMs: number = 300;
  @Output() searchChange = new EventEmitter<string>();

  private searchSubject = new Subject<string>();
  private subscription?: Subscription;

  readonly Search = Search;

  ngOnInit() {
    this.subscription = this.searchSubject.pipe(
      debounceTime(this.debounceMs),
      distinctUntilChanged()
    ).subscribe(val => {
      this.searchChange.emit(val);
    });
  }

  onSearchChange(val: string) {
    this.searchSubject.next(val);
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
