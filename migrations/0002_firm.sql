create table if not exists firm_settings (
  id integer primary key,
  legal_name text not null default 'Oberg & Co. Corp.',
  trade_name text not null default 'Oberg & Co.',
  email text not null default 'bill.oberg@obergcpa.com',
  phone text not null default '215-657-0200',
  street text not null default '319 Easton Rd',
  city text not null default 'Willow Grove',
  region text not null default 'PA',
  postal_code text not null default '19090',
  hours text not null default '',
  portal_url text not null default '',
  booking_url text not null default '',
  site_origin text not null default 'https://www.obergcpa.com',
  founder_note text not null default '',
  published_services text not null default 'tax-planning,tax-preparation,accounting-financial-reporting,business-advisory,bookkeeping,business-consulting',
  acquisition_published text not null default 'yes',
  constraint firm_settings_singleton check (id = 1)
);

insert into firm_settings (id) values (1) on conflict (id) do nothing;

create table if not exists firm_admins (
  email text primary key,
  created_at timestamptz not null default now()
);

create table if not exists inquiries (
  id serial primary key,
  first_name text not null,
  last_name text not null,
  company text not null default '',
  email text not null,
  phone text not null default '',
  inquiry_type text not null,
  contact_method text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists content_docs (
  key text primary key,
  body text not null,
  updated_at timestamptz not null default now()
);
