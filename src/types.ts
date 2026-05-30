/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Treatment {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  duration: string;
  recovery: string;
  targetArea: string;
  averageSessions: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: {
    text: string;
    value: string;
    score: number;
    description?: string;
  }[];
}

export interface QuizResult {
  title: string;
  subtitle: string;
  description: string;
  careTips: string[];
  recommendedInterval: string;
}

export interface BookingState {
  treatmentId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  date: string;
  timeSlot: string;
  hadBotoxBefore: boolean;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  age?: number;
  treatmentName: string;
  quote: string;
  rating: number;
  date: string;
}
