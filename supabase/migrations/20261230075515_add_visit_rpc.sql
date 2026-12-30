-- # Add safe hall-visit counter function
--
-- 1. Short title: Add the safe hall-visit RPC.
-- 2. Plain-English explanation: A small server-side function
--    record_hall_visit(p_hall_id text) counts a visit to a hall. It is the
--    ONLY way the public can write to the hall_visits table: it validates
--    the hall id, creates the counter row if missing, and can never be used
--    to read or reset other rows. The public gets EXECUTE on it but has no
--    direct write access to the table.
-- 3. New objects: function record_hall_visit(text) returns the new count.
-- 4. Modified tables: none (table created in the previous migration).
-- 5. Security: SECURITY DEFINER so it can write the counter while the
--    public cannot write hall_visits directly. EXECUTE revoked from PUBLIC
--    and granted only to anon + authenticated. The function validates that
--    a non-empty hall id is supplied. No RLS changes.
-- 6. Notes: idempotent (CREATE OR REPLACE; DROP POLICY not needed here).

CREATE OR REPLACE FUNCTION record_hall_visit(p_hall_id text)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_count bigint;
BEGIN
  IF p_hall_id IS NULL OR length(trim(p_hall_id)) = 0 THEN
    RAISE EXCEPTION 'hall id is required';
  END IF;

  INSERT INTO hall_visits (hall_id, visit_count)
  VALUES (trim(p_hall_id), 1)
  ON CONFLICT (hall_id) DO UPDATE
    SET visit_count = hall_visits.visit_count + 1,
        last_visited_at = now()
  RETURNING visit_count INTO v_count;

  RETURN v_count;
END;
$$;

REVOKE EXECUTE ON FUNCTION record_hall_visit(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION record_hall_visit(text) TO anon, authenticated;