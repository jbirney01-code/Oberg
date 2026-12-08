update firm_settings
set
  published_services = 'tax-planning,tax-preparation,accounting-financial-reporting,business-advisory,bookkeeping,business-consulting,audit-assurance,personal-financial-planning,retirement-planning,estate-planning,elder-care,wealth-management,small-business-accounting,payroll,part-time-cfo,forensic-accounting,cash-flow,bank-financing,business-valuation,business-financial-planning,succession-planning,business-formation,nonprofit,internal-controls,litigation-support,business-tax-preparation,estate-trust-tax,cryptocurrency,tax-relief,quickbooks',
  portal_url = case
    when portal_url is null or btrim(portal_url) = '' then 'https://www.securefirmportal.com/Account/Register/26093'
    else portal_url
  end
where id = 1;
