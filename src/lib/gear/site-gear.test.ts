import { describe, expect, it } from 'vitest';
import { findEquipmentBoard } from './site-gear';

describe('findEquipmentBoard', () => {
  it('uses trade links when the site wraps equipment in links', () => {
    const section = document.createElement('section');
    section.innerHTML = '<div class="board"><a href="/trade2/search/poe2/a"><img alt="item"></a><a href="/trade2/search/poe2/b"><img alt="item"></a></div>';

    expect(findEquipmentBoard(section)?.className).toBe('board');
  });

  it('uses item images when the site renders equipment without trade links', () => {
    const section = document.createElement('section');
    section.innerHTML = '<div class="equipment-grid"><img alt="item"><img alt="item"></div><aside>Equipment Priority</aside>';

    expect(findEquipmentBoard(section)?.className).toBe('equipment-grid');
  });

  it('returns no board when the equipment section has no items or trade links', () => {
    const section = document.createElement('section');

    expect(findEquipmentBoard(section)).toBeNull();
  });
});
