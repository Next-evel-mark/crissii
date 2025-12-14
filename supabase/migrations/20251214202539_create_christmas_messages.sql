/*
  # Christmas Messages Schema

  1. New Tables
    - `christmas_messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `sender_name` (text) - Name of the person sending the message
      - `recipient_name` (text) - Name of the person receiving the message
      - `unique_code` (text, unique) - Unique code for sharing the message link
      - `created_at` (timestamptz) - Timestamp when the message was created
  
  2. Security
    - Enable RLS on `christmas_messages` table
    - Add policy for anyone to create messages (public)
    - Add policy for anyone to read messages by unique code (public)
*/

CREATE TABLE IF NOT EXISTS christmas_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL,
  recipient_name text NOT NULL,
  unique_code text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE christmas_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create messages"
  ON christmas_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read messages by code"
  ON christmas_messages
  FOR SELECT
  TO anon
  USING (true);