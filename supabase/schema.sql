-- ============================================
-- SUPABASE SCHEMA - New Beauty Center Barby
-- ============================================

-- Enable RLS
ALTER TABLE IF EXISTS operators ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS services ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS bookings ENABLE ROW LEVEL SECURITY;

-- Drop tables if recreating
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS clients CASCADE;
DROP TABLE IF EXISTS operator_schedules CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS operators CASCADE;

-- ============================================
-- OPERATORS
-- ============================================
CREATE TABLE operators (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  rating NUMERIC(2,1) DEFAULT 5.0,
  specialties TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SERVICES
-- ============================================
CREATE TABLE services (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  duration INTEGER NOT NULL,
  price INTEGER NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CLIENTS
-- ============================================
CREATE TABLE clients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  birthday TEXT,
  preferences TEXT DEFAULT '',
  loyalty_points INTEGER DEFAULT 0,
  total_spent INTEGER DEFAULT 0,
  last_visit TEXT,
  visit_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- BOOKINGS
-- ============================================
CREATE TABLE bookings (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  client_id TEXT NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  operator_id TEXT NOT NULL REFERENCES operators(id),
  service_id TEXT NOT NULL REFERENCES services(id),
  date TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'completed', 'cancelled', 'no-show')),
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  client_email TEXT,
  total_price INTEGER NOT NULL,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- OPERATOR SCHEDULES (JSON flex)
-- ============================================
CREATE TABLE operator_schedules (
  operator_id TEXT PRIMARY KEY REFERENCES operators(id) ON DELETE CASCADE,
  schedule JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- RLS POLICIES (Allow all for MVP - tighten later)
-- ============================================
ALTER TABLE operators ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE operator_schedules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all" ON operators FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON services FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON clients FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON bookings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON operator_schedules FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- SEED DATA
-- ============================================

INSERT INTO operators (id, name, rating, specialties) VALUES
  ('antonio', 'Antonio', 5.0, ARRAY['capelli', 'consulenza']),
  ('mattia', 'Mattia Starvaggi', 5.0, ARRAY['barba', 'taglio_uomo', 'capelli']),
  ('gioele', 'Gioele Larossa', 5.0, ARRAY['barba', 'taglio_uomo', 'capelli']),
  ('luca', 'Luca', 4.9, ARRAY['barba', 'capelli']),
  ('andrea', 'Andrea', 5.0, ARRAY['barba', 'capelli']),
  ('barbara', 'Barbara', 4.8, ARRAY['viso', 'depilazione', 'corpo']),
  ('alessandra', 'Alessandra', 4.8, ARRAY['viso', 'corpo', 'unghie', 'capelli']);

INSERT INTO services (id, name, duration, price, category) VALUES
  ('taglio_uomo', 'Taglio uomo', 45, 18, 'capelli'),
  ('taglio_donna', 'Taglio donna', 45, 22, 'capelli'),
  ('colore_piega_corta', 'Colore + piega corta', 120, 51, 'capelli'),
  ('colore_piega_lunga', 'Colore + piega lunga', 150, 67, 'capelli'),
  ('permanente', 'Permanente piega corta', 120, 57, 'capelli'),
  ('laminazione', 'Laminazione sopracciglia', 30, 25, 'viso'),
  ('taglio_barba', 'Taglio barba', 30, 10, 'barba'),
  ('piega', 'Piega capelli', 45, 17, 'capelli'),
  ('manicure', 'Manicure Semipermanente', 60, 25, 'unghie'),
  ('trattamenti_viso', 'Pulizia viso profonda', 60, 45, 'viso'),
  ('massaggio', 'Massaggio Rilassante Corpo', 60, 50, 'corpo'),
  ('epilazione', 'Epilazione Sopracciglia/Labbretto', 15, 7, 'depilazione');

INSERT INTO clients (id, name, phone, email, birthday, preferences, loyalty_points, total_spent, last_visit, visit_count) VALUES
  ('cl_marco_r', 'Marco Rossi', '+39 333 123 4567', 'marco.rossi@email.it', '1988-05-12', 'Taglio sfumato cortissimo, usa cera opaca', 45, 270, '2026-06-15', 15),
  ('cl_elena_b', 'Elena Bianchi', '+39 347 987 6543', 'elena.b@gmail.com', '1993-11-22', 'Sotto-tono freddo per colore, piega mossa', 80, 540, '2026-06-28', 8),
  ('cl_giuseppe_v', 'Giuseppe Verdi', '+39 328 444 5555', 'peppe.verdi@outlook.com', '1975-02-02', 'Modellatura barba con panno caldo', 20, 110, '2026-07-02', 6),
  ('cl_valeria_m', 'Valeria Marini', '+39 339 888 9999', 'valeria.m@yahoo.it', '1990-08-19', 'Smalto semipermanente nude, pelle sensibile', 50, 310, '2026-07-04', 10);

INSERT INTO bookings (id, client_id, operator_id, service_id, date, start_time, end_time, status, client_name, client_phone, client_email, total_price, notes, created_at) VALUES
  ('bk_001', 'cl_marco_r', 'mattia', 'taglio_uomo', '2026-07-07', '10:00', '10:45', 'confirmed', 'Marco Rossi', '+39 333 123 4567', 'marco.rossi@email.it', 18, 'Taglio sfumato ordinario', '2026-07-05T14:20:00Z'),
  ('bk_002', 'cl_giuseppe_v', 'gioele', 'taglio_barba', '2026-07-07', '11:30', '12:00', 'confirmed', 'Giuseppe Verdi', '+39 328 444 5555', 'peppe.verdi@outlook.com', 10, 'Panno caldo incluso', '2026-07-06T09:15:00Z'),
  ('bk_003', 'cl_elena_b', 'alessandra', 'colore_piega_lunga', '2026-07-08', '15:00', '17:30', 'confirmed', 'Elena Bianchi', '+39 347 987 6543', 'elena.b@gmail.com', 67, '', '2026-07-04T18:00:00Z'),
  ('bk_004', 'cl_valeria_m', 'barbara', 'trattamenti_viso', '2026-07-09', '09:30', '10:30', 'confirmed', 'Valeria Marini', '+39 339 888 9999', 'valeria.m@yahoo.it', 45, 'Pelle delicata', '2026-07-06T11:00:00Z'),
  ('bk_hist_001', 'cl_marco_r', 'mattia', 'taglio_uomo', '2026-06-15', '16:00', '16:45', 'completed', 'Marco Rossi', '+39 333 123 4567', 'marco.rossi@email.it', 18, '', '2026-06-12T10:00:00Z'),
  ('bk_hist_002', 'cl_giuseppe_v', 'luca', 'taglio_uomo', '2026-06-20', '11:00', '11:45', 'no-show', 'Giuseppe Verdi', '+39 328 444 5555', 'peppe.verdi@outlook.com', 18, 'Non si e presentato', '2026-06-18T15:30:00Z');

INSERT INTO operator_schedules (operator_id, schedule) VALUES
  ('antonio', '{"tuesday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"wednesday":{"status":"on","start":"09:00","end":"22:00","breaks":[{"start":"13:00","end":"14:00"},{"start":"19:30","end":"20:15"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"saturday":{"status":"on","start":"09:00","end":"18:00","breaks":[{"start":"12:30","end":"13:15"}]}}'::jsonb),
  ('mattia', '{"tuesday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"wednesday":{"status":"on","start":"14:00","end":"22:00","breaks":[{"start":"18:30","end":"19:00"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"saturday":{"status":"on","start":"09:00","end":"18:00","breaks":[{"start":"13:00","end":"13:30"}]}}'::jsonb),
  ('gioele', '{"tuesday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"12:00","end":"13:00"}]},"wednesday":{"status":"on","start":"09:00","end":"17:00","breaks":[{"start":"13:00","end":"14:00"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"12:00","end":"13:00"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"12:00","end":"13:00"}]},"saturday":{"status":"on","start":"09:00","end":"18:00","breaks":[{"start":"12:00","end":"12:30"}]}}'::jsonb),
  ('luca', '{"tuesday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"14:00","end":"15:00"}]},"wednesday":{"status":"on","start":"13:00","end":"22:00","breaks":[{"start":"17:00","end":"17:30"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"14:00","end":"15:00"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"14:00","end":"15:00"}]},"saturday":{"status":"on","start":"09:00","end":"18:00","breaks":[{"start":"13:30","end":"14:00"}]}}'::jsonb),
  ('andrea', '{"tuesday":{"status":"off"},"wednesday":{"status":"on","start":"09:00","end":"22:00","breaks":[{"start":"13:00","end":"14:00"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"saturday":{"status":"on","start":"09:00","end":"18:00","breaks":[{"start":"13:00","end":"13:30"}]}}'::jsonb),
  ('barbara', '{"tuesday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"wednesday":{"status":"on","start":"09:00","end":"22:00","breaks":[{"start":"13:00","end":"14:00"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"13:00","end":"14:00"}]},"saturday":{"status":"off"}}'::jsonb),
  ('alessandra', '{"tuesday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"12:30","end":"13:30"}]},"wednesday":{"status":"on","start":"12:00","end":"22:00","breaks":[{"start":"16:00","end":"16:30"}]},"thursday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"12:30","end":"13:30"}]},"friday":{"status":"on","start":"09:00","end":"19:30","breaks":[{"start":"12:30","end":"13:30"}]},"saturday":{"status":"on","start":"09:00","end":"18:00","breaks":[{"start":"13:00","end":"13:30"}]}}'::jsonb);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_bookings_date ON bookings(date);
CREATE INDEX idx_bookings_operator ON bookings(operator_id);
CREATE INDEX idx_bookings_client ON bookings(client_id);
CREATE INDEX idx_bookings_status ON bookings(status);
