import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import path from 'path';

const dbPath = path.join(process.cwd(), 'db.json');
const adapter = new JSONFile<DatabaseSchema>(dbPath);
const db = new Low<DatabaseSchema>(adapter, { appointments: [], orders: [], reviews: [] });

interface Appointment {
  id: number;
  name: string;
  email?: string;
  age?: string;
  locality?: string;
  phone: string;
  service: string;
  doctor: string;
  date: string;
  time: string;
  notes?: string;
  created_at: string;
}

interface Order {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  products: string;
  total: number;
  status: string;
  created_at: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  comment?: string;
  created_at: string;
}

interface DatabaseSchema {
  appointments: Appointment[];
  orders: Order[];
  reviews: Review[];
}

async function ensureDb() {
  await db.read();
  db.data ||= { appointments: [], orders: [], reviews: [] };
  await db.write();
}

export async function addAppointment(appointment: Omit<Appointment, 'id' | 'created_at'>) {
  await ensureDb();
  const id = db.data!.appointments.length ? db.data!.appointments[db.data!.appointments.length - 1].id + 1 : 1;
  db.data!.appointments.push({ ...appointment, id, created_at: new Date().toISOString() });
  await db.write();
}

export async function getAppointments() {
  await ensureDb();
  return [...db.data!.appointments].reverse();
}

export async function addOrder(order: Omit<Order, 'id' | 'created_at' | 'status'>) {
  await ensureDb();
  const id = db.data!.orders.length ? db.data!.orders[db.data!.orders.length - 1].id + 1 : 1;
  db.data!.orders.push({ ...order, id, status: 'pending', created_at: new Date().toISOString() });
  await db.write();
}

export async function getOrders() {
  await ensureDb();
  return [...db.data!.orders].reverse();
}

export async function addReview(review: Omit<Review, 'id' | 'created_at'>) {
  await ensureDb();
  const id = db.data!.reviews.length ? db.data!.reviews[db.data!.reviews.length - 1].id + 1 : 1;
  db.data!.reviews.push({ ...review, id, created_at: new Date().toISOString() });
  await db.write();
}

export async function getReviews() {
  await ensureDb();
  return [...db.data!.reviews].reverse();
}