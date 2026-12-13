import React from 'react';

import { render, screen, fireEvent } from '@testing-library/react';

import ChatAssistant, { getAnswer } from './ChatAssistant';

import { faqs, getReply } from './chatKnowledge';

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };

  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
  };

  window.scrollTo = jest.fn();
});

test('matches all curated questions and common alternative wording', () => {
  expect(faqs.length).toBeGreaterThanOrEqual(80);

  faqs.forEach((item) => {
    expect(getReply(item.question)).toBe(item);
  });

  expect(getAnswer('How much will my ADU cost?')).toMatch(
    /ADU pricing depends/,
  );

  expect(getAnswer('Do you serve Glendale?')).toMatch(/Greater Los Angeles/);

  expect(getReply('Can you design a spaceship?').contact).toBe(true);
});

test('opens, locks scrolling, browses, answers and closes', () => {
  render(<ChatAssistant />);

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Open AXIUM assistant',
    }),
  );

  expect(document.body.style.position).toBe('fixed');

  expect(document.documentElement.style.overflow).toBe('hidden');

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Browse FAQs',
    }),
  );

  fireEvent.click(
    screen.getByRole('button', {
      name: 'ADU & JADU',
    }),
  );

  fireEvent.change(screen.getByLabelText('Search frequent questions'), {
    target: {
      value: 'garage',
    },
  });

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Can I convert a garage into an ADU?',
    }),
  );

  expect(screen.getByText(/A garage may be eligible/)).toBeTruthy();

  fireEvent.change(screen.getByLabelText('Your question'), {
    target: {
      value: 'Can you design a spaceship?',
    },
  });

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Send question',
    }),
  );

  expect(
    screen.getByRole('link', {
      name: 'Contact AXIUM',
    }),
  ).toBeTruthy();

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Close chat',
    }),
  );

  expect(document.body.style.position).toBe('');

  expect(document.documentElement.style.overflow).toBe('');

  expect(window.scrollTo).toHaveBeenCalled();

  expect(screen.queryByRole('log')).toBeNull();
});
