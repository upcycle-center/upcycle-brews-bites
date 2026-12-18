import { useEffect, useState } from 'react';
import { DASHBOARD_MENU_API_URL, MENU, type DietaryTag, type MenuCategory, type MenuItem } from './data';
import { imageUrl } from './imageUrl';

interface ApiMenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  tags: string[];
  desc: string;
  photoUrl: string | null;
  cocktail: string | null;
  cocktailNote: string | null;
  beer: string | null;
  beerNote: string | null;
}

export interface LiveMenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  tags: DietaryTag[];
  desc: string;
  photoSrc: string;
  cocktail: string | null;
  cocktailNote: string | null;
  beer: string | null;
  beerNote: string | null;
}

const VALID_CATEGORIES = new Set<MenuCategory>(['small', 'big', 'latenight']);

function fromStaticMenu(): LiveMenuItem[] {
  return MENU.map((item: MenuItem) => ({
    ...item,
    photoSrc: imageUrl(`images/menu/${item.id}.jpg`),
  }));
}

/**
 * Loads the published menu from the upcycle-ops dashboard
 * (DASHBOARD_MENU_API_URL) when it's configured, falling back to the
 * static MENU array in data.ts if it's blank, unreachable, or returns no
 * items — the dashboard going down should never take the menu section
 * with it.
 */
export function useMenu(): LiveMenuItem[] {
  const [items, setItems] = useState<LiveMenuItem[]>(fromStaticMenu);

  useEffect(() => {
    if (!DASHBOARD_MENU_API_URL.trim()) return;

    let cancelled = false;
    fetch(DASHBOARD_MENU_API_URL)
      .then((res) => (res.ok ? (res.json() as Promise<{ items?: ApiMenuItem[] }>) : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data) => {
        if (cancelled) return;
        const apiItems = (data.items ?? []).filter((i): i is ApiMenuItem & { category: MenuCategory } =>
          VALID_CATEGORIES.has(i.category as MenuCategory)
        );
        if (apiItems.length === 0) return;
        setItems(
          apiItems.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            category: i.category,
            tags: i.tags as DietaryTag[],
            desc: i.desc,
            photoSrc: i.photoUrl || imageUrl(`images/menu/${i.id}.jpg`),
            cocktail: i.cocktail,
            cocktailNote: i.cocktailNote,
            beer: i.beer,
            beerNote: i.beerNote,
          }))
        );
      })
      .catch(() => {
        // Keep the static fallback already in state.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return items;
}
