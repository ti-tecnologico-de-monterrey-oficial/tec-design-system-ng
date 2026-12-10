import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BmbCalendarHourViewComponent } from './bmb-calendar-hour-view.component';

describe('BmbCalendarHourViewComponent', () => {
  let component: BmbCalendarHourViewComponent;
  let fixture: ComponentFixture<BmbCalendarHourViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BmbCalendarHourViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BmbCalendarHourViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create 24 hour labels with am/pm format', () => {
    const hours = component.createHoursRows();

    expect(hours.length).toBe(24);
    expect(hours[0]).toBe('12 am');
    expect(hours[1]).toBe('1 am');
    expect(hours[12]).toBe('12 pm');
    expect(hours[23]).toBe('11 pm');
  });

  it('should regenerate hours on changes', () => {
    const createHoursRowsSpy = jest.spyOn(
      component,
      'createHoursRows',
    );

    component.ngOnChanges();

    expect(createHoursRowsSpy).toHaveBeenCalled();
    expect(component.hours.length).toBe(24);
  });

  describe('scroll to the current hour', () => {
    let calendar: HTMLElement;
    let container: HTMLElement;
    let row: HTMLElement;

    beforeEach(() => {
      component.uuid = 'unit-test-uuid';
      component.scrollToHour = 6;

      calendar = document.createElement('div');
      calendar.classList.add('bmb_calendar');
      container = document.createElement('div');
      container.style.overflowY = 'auto';
      container.scrollTo = jest.fn();
      row = document.createElement('div');
      row.id = 'bmbCalendarHourViewHour_unit-test-uuid_6';
      row.scrollIntoView = jest.fn();

      container.appendChild(row);
      calendar.appendChild(container);
      document.body.appendChild(calendar);
    });

    afterEach(() => {
      document.body.removeChild(calendar);
    });

    const setContainerSize = (scrollHeight: number, clientHeight: number) => {
      Object.defineProperty(container, 'scrollHeight', {
        configurable: true,
        value: scrollHeight,
      });
      Object.defineProperty(container, 'clientHeight', {
        configurable: true,
        value: clientHeight,
      });
    };

    it('should scroll only the calendar scroll container to the current hour row', () => {
      setContainerSize(1000, 300);
      container.scrollTop = 20;
      jest
        .spyOn(container, 'getBoundingClientRect')
        .mockReturnValue({ top: 100 } as DOMRect);
      jest
        .spyOn(row, 'getBoundingClientRect')
        .mockReturnValue({ top: 300 } as DOMRect);

      component.ngAfterViewInit();

      expect(container.scrollTo).toHaveBeenCalledWith({
        top: 220,
        behavior: 'smooth',
      });
      expect(row.scrollIntoView).not.toHaveBeenCalled();
    });

    it('should wait until the container becomes scrollable before scrolling', () => {
      let notifyResize: () => void = () => undefined;
      const disconnect = jest.fn();
      const originalResizeObserver = globalThis.ResizeObserver;
      globalThis.ResizeObserver = jest.fn((callback: ResizeObserverCallback) => {
        notifyResize = () => callback([], {} as ResizeObserver);
        return { observe: jest.fn(), unobserve: jest.fn(), disconnect };
      }) as unknown as typeof ResizeObserver;

      setContainerSize(800, 800);
      component.ngAfterViewInit();
      expect(container.scrollTo).not.toHaveBeenCalled();

      setContainerSize(800, 300);
      notifyResize();

      expect(container.scrollTo).toHaveBeenCalledTimes(1);
      expect(disconnect).toHaveBeenCalled();
      globalThis.ResizeObserver = originalResizeObserver;
    });

    it('should not scroll anything outside the calendar', () => {
      container.style.overflowY = 'visible';
      const pageScroll = jest.spyOn(window, 'scrollTo').mockImplementation();

      component.ngAfterViewInit();

      expect(container.scrollTo).not.toHaveBeenCalled();
      expect(row.scrollIntoView).not.toHaveBeenCalled();
      expect(pageScroll).not.toHaveBeenCalled();
    });
  });
});
