// src/utils/api.js
// ADDED: Placeholder API abstraction returning static data; swap with real endpoints later.

import { sportsData } from "../data/sports.js";
import { upcomingTournaments } from "../data/tournaments.js";

// TODO: Replace with real fetch calls once backend endpoints are ready.
export async function fetchSports() {
  return Promise.resolve(sportsData);
}

export async function fetchSportBySlug(slug) {
  const sport = sportsData.find((item) => item.slug === slug);
  return Promise.resolve(sport ?? null);
}

export async function fetchUpcomingTournaments() {
  return Promise.resolve(upcomingTournaments);
}

export async function fetchTestimonials() {
  const testimonials = sportsData.flatMap((sport) => sport.testimonials || []);
  return Promise.resolve(testimonials);
}
