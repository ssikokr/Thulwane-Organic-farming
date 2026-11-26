# Connecting the Farmer Registration App to Huawei Cloud

This app now has a real backend (`server/`) that talks to **Huawei Cloud RDS
for PostgreSQL** (farmer data) and **Huawei Cloud OBS** (photos). It has been
tested end-to-end against a real Postgres database. What's left is provisioning
the actual Huawei Cloud resources and dropping the credentials into `.env`.

Nothing below requires touching application code — it's console clicks + one
`.env` file.

---

## 1. Create the database (Huawei Cloud RDS for PostgreSQL)

1. Huawei Cloud Console → **RDS** → **Instances** → **Buy DB Instance**.
2. Configuration:
   - **DB Engine**: PostgreSQL, version 15 or later
   - **Region**: `AF-Johannesburg (af-south-1)` — keeps data in South Africa for POPIA compliance and gives farmers the lowest latency
   - **Instance class**: smallest single-node option is enough for a pilot (a few thousand farmers)
   - **Storage**: 40 GB is plenty to start
3. Once it's running, open the instance → **Connection Information** and copy:
   - Internal/floating IP → `DB_HOST`
   - Port (usually 5432) → `DB_PORT`
4. **Security group**: add an inbound rule allowing TCP 5432 from the IP/security group of wherever you deploy the API server (see Step 4). Don't open it to `0.0.0.0/0`.
5. Set a master password when creating the instance → `DB_PASSWORD` (user is usually `root` or whatever you set → `DB_USER`).
6. Create the database and tables:
   ```bash
   # From a machine that can reach the RDS instance (VPN, ECS, or a temporarily
   # opened security group rule):
   psql "host=<DB_HOST> port=5432 dbname=postgres user=<DB_USER> password=<DB_PASSWORD> sslmode=require" \
     -c "CREATE DATABASE soweto_market_supplier_db;"

   psql "host=<DB_HOST> port=5432 dbname=soweto_market_supplier_db user=<DB_USER> password=<DB_PASSWORD> sslmode=require" \
     -f server/schema.sql
   ```

## 2. Create photo storage (Huawei Cloud OBS)

1. Console → **Object Storage Service (OBS)** → **Create Bucket**.
   - Region: same as RDS (`af-south-1`)
   - Bucket policy: **Private**
2. Console → click your username (top right) → **My Credentials** → **Access Keys** → **Create Access Key**. This downloads a `.csv` with:
   - `ACCESS_KEY_ID`
   - `SECRET_ACCESS_KEY`
   Store this file somewhere safe — Huawei only shows the secret once.
3. `OBS_ENDPOINT` is `obs.af-south-1.myhuaweicloud.com` (already filled in `.env.example`).
4. `OBS_BUCKET_NAME` is the bucket name you chose in step 1.
5. (Optional, later) Put a CDN in front of the bucket for faster photo loading on mobile data, then set `OBS_CDN_DOMAIN`.

## 3. Fill in `.env`

```bash
cp .env.example .env
```

Then edit `.env` and replace every `<TO_BE_PROVIDED>` with the real values from
steps 1 and 2.

## 4. Run it

**Local check (before deploying), from your laptop:**
```bash
npm install
npm run build
npm run start        # single process: serves the built app + the API on :8787
```
Open `http://localhost:8787` — you should see the real app talking to the real
database. The green "Huawei Cloud" status pill in the app will say Connected
once `DB_HOST` etc. are correct and the security group allows your IP through.

**Deploying it for real (so farmers/coordinators can reach it from anywhere):**
The simplest option is a small Huawei Cloud **ECS** (VM) instance in the same
region/VPC as the RDS instance:
1. Buy a small ECS instance (2 vCPU / 4GB is plenty), Ubuntu, in `af-south-1`.
2. Add its security group to the RDS instance's inbound allow-list (Step 1.4) instead of opening RDS to the internet.
3. On the ECS instance: install Node.js 20+, `git clone` (or `scp`) this project, `cp .env.example .env` and fill it in, then:
   ```bash
   npm install
   npm run build
   npm run start
   ```
4. Put it behind Huawei Cloud **ELB** (load balancer) + a free-tier or your own domain if you want HTTPS and a proper URL (e.g. `register.sowetomarket.org.za`) instead of a bare IP.
5. For always-on, run it under `pm2` or a systemd service instead of a bare `npm run start` in a terminal, so it survives reboots.

## 5. What already works without any of the above

The app still works fully offline/locally right now — registrations save to
the browser and the dashboard shows real numbers from whatever's been entered
on that device. This is intentional: it's the same "offline caching, sync
later" behaviour a farmer would see on the farm with poor signal. The
"Huawei Cloud" status indicator in the app honestly reflects whether it's
actually connected to RDS or running on local/cached data — it no longer fakes
a permanent "Connected" state.

## API reference (for anyone extending this later)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Confirms live DB connection + whether OBS is configured |
| GET | `/api/farmers` | List all registered farmers (dashboard/admin) |
| GET | `/api/farmers/lookup?email=` | Look up one farmer by email (login) |
| POST | `/api/farmers` | Create a new farmer registration |
| PUT | `/api/farmers/:profileId` | Update profile + farm info |
| DELETE | `/api/farmers/:profileId` | Remove a farmer record |
| POST | `/api/uploads/presign` | Get a presigned OBS upload URL for a photo |
| POST | `/api/uploads/confirm` | Save metadata after a successful OBS upload |
| GET / POST | `/api/announcements` | List / publish programme announcements |
