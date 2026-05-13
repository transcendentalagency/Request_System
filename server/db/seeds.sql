-- =========================
-- user seeds
-- =========================
INSERT INTO user (Username, Email, Position, Active)
VALUES 
('jdoe', 'jdoe@company.com', 'Developer', 1),
('asmith', 'asmith@company.com', 'Support Specialist', 1);

-- =========================
-- roles seeds
-- =========================
INSERT INTO roles (Role, User)
VALUES
('Manager', 1),
('Admin', 2);

-- =========================
-- request seeds
-- =========================
INSERT INTO request (Title, Manager, User, Approved, Notes, StartDay, StartTime, EndDay, EndTime)
VALUES
(
  'Server Maintenance Window',
  'jdoe',
  2,
  1,
  'Routine backend updates and patching',
  '2026-05-20',
  '02:00:00',
  '2026-05-20',
  '04:00:00'
),
(
  'Customer Support Training Session',
  'asmith',
  1,
  0,
  'Training for new support escalation process',
  '2026-05-22',
  '10:00:00',
  '2026-05-22',
  '12:00:00'
);