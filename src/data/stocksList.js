// ============================================================
// Curated watchlist shown in the Stocks section.
// `yahooSymbol` is the Yahoo Finance symbol (NSE-listed Indian
// stocks use the ".NS" suffix). Name/sector/exchange are static
// reference data — price, change, OHLC and volume always come
// live from Yahoo Finance (see src/lib/yahooFinance.js).
// ============================================================

export const SECTORS = [
  "Banking",
  "IT Services",
  "Oil & Gas",
  "FMCG",
  "Telecom",
  "Financial Services",
  "Consumer Goods"
];

export const STOCKS = [
  { symbol: "RELIANCE",   yahooSymbol: "RELIANCE.NS",   name: "Reliance Industries Ltd.",        sector: "Oil & Gas" },
  { symbol: "TCS",        yahooSymbol: "TCS.NS",        name: "Tata Consultancy Services Ltd.",  sector: "IT Services" },
  { symbol: "HDFCBANK",   yahooSymbol: "HDFCBANK.NS",   name: "HDFC Bank Ltd.",                  sector: "Banking" },
  { symbol: "INFY",       yahooSymbol: "INFY.NS",       name: "Infosys Ltd.",                    sector: "IT Services" },
  { symbol: "ICICIBANK",  yahooSymbol: "ICICIBANK.NS",  name: "ICICI Bank Ltd.",                 sector: "Banking" },
  { symbol: "BHARTIARTL", yahooSymbol: "BHARTIARTL.NS", name: "Bharti Airtel Ltd.",              sector: "Telecom" },
  { symbol: "ITC",        yahooSymbol: "ITC.NS",        name: "ITC Ltd.",                        sector: "FMCG" },
  { symbol: "HINDUNILVR", yahooSymbol: "HINDUNILVR.NS", name: "Hindustan Unilever Ltd.",         sector: "FMCG" },
  { symbol: "SBIN",       yahooSymbol: "SBIN.NS",       name: "State Bank of India",             sector: "Banking" },
  { symbol: "BAJFINANCE", yahooSymbol: "BAJFINANCE.NS", name: "Bajaj Finance Ltd.",              sector: "Financial Services" },
  { symbol: "LT",         yahooSymbol: "LT.NS",         name: "Larsen & Toubro Ltd.",            sector: "Construction & Engineering" },
  { symbol: "KOTAKBANK",  yahooSymbol: "KOTAKBANK.NS",  name: "Kotak Mahindra Bank Ltd.",        sector: "Banking" },
  { symbol: "AXISBANK",   yahooSymbol: "AXISBANK.NS",   name: "Axis Bank Ltd.",                  sector: "Banking" },
  { symbol: "MARUTI",     yahooSymbol: "MARUTI.NS",     name: "Maruti Suzuki India Ltd.",        sector: "Automobile" },
  { symbol: "SUNPHARMA",  yahooSymbol: "SUNPHARMA.NS",  name: "Sun Pharmaceutical Industries Ltd.", sector: "Pharmaceuticals" },
  { symbol: "TITAN",      yahooSymbol: "TITAN.NS",      name: "Titan Company Ltd.",              sector: "Consumer Durables" },
  { symbol: "ASIANPAINT", yahooSymbol: "ASIANPAINT.NS", name: "Asian Paints Ltd.",               sector: "Paints" },
  { symbol: "ULTRACEMCO", yahooSymbol: "ULTRACEMCO.NS", name: "UltraTech Cement Ltd.",           sector: "Cement" },
  { symbol: "NESTLEIND",  yahooSymbol: "NESTLEIND.NS",  name: "Nestle India Ltd.",               sector: "FMCG" }, 
  { symbol: "TATASILVER", yahooSymbol: "TATSILV.NS",    name: "Tata Silver Ltd.",                sector: "Consumer Goods" },
  { symbol: "TATAGOLD",   yahooSymbol: "TATAGOLD.NS",   name: "Tata Gold Ltd.",                  sector: "Consumer Goods" },
  { symbol: "BAJAJFINSV", yahooSymbol: "BAJAJFINSV.NS", name: "Bajaj Finserv Ltd.",              sector: "Financial Services" },
  { symbol: "WIPRO",      yahooSymbol: "WIPRO.NS",      name: "Wipro Ltd.",                      sector: "IT Services" },
  { symbol: "HCLTECH",    yahooSymbol: "HCLTECH.NS",    name: "HCL Technologies Ltd.",           sector: "IT Services" },
  { symbol: "M&M",        yahooSymbol: "M&M.NS",        name: "Mahindra & Mahindra Ltd.",        sector: "Automobile" },
  { symbol: "TATASTEEL",  yahooSymbol: "TATASTEEL.NS",  name: "Tata Steel Ltd.",                 sector: "Metals & Mining" },
  { symbol: "JSWSTEEL",   yahooSymbol: "JSWSTEEL.NS",   name: "JSW Steel Ltd.",                  sector: "Metals & Mining" },
  { symbol: "NTPC",       yahooSymbol: "NTPC.NS",       name: "NTPC Ltd.",                       sector: "Power" },
  { symbol: "POWERGRID",  yahooSymbol: "POWERGRID.NS",  name: "Power Grid Corporation of India Ltd.", sector: "Power" },
  { symbol: "ONGC",       yahooSymbol: "ONGC.NS",       name: "Oil and Natural Gas Corporation Ltd.", sector: "Oil & Gas" },
  { symbol: "COALINDIA",  yahooSymbol: "COALINDIA.NS",  name: "Coal India Ltd.",                 sector: "Mining" },
  { symbol: "ADANIENT",   yahooSymbol: "ADANIENT.NS",   name: "Adani Enterprises Ltd.",          sector: "Diversified" },
  { symbol: "ADANIPORTS", yahooSymbol: "ADANIPORTS.NS", name: "Adani Ports and Special Economic Zone Ltd.", sector: "Infrastructure" },
  { symbol: "GRASIM",     yahooSymbol: "GRASIM.NS",     name: "Grasim Industries Ltd.",          sector: "Diversified" },
  { symbol: "HINDALCO",   yahooSymbol: "HINDALCO.NS",   name: "Hindalco Industries Ltd.",        sector: "Metals & Mining" },
  { symbol: "DRREDDY",    yahooSymbol: "DRREDDY.NS",    name: "Dr. Reddy's Laboratories Ltd.",   sector: "Pharmaceuticals" },
  { symbol: "CIPLA",      yahooSymbol: "CIPLA.NS",      name: "Cipla Ltd.",                      sector: "Pharmaceuticals" },
  { symbol: "DIVISLAB",   yahooSymbol: "DIVISLAB.NS",   name: "Divi's Laboratories Ltd.",        sector: "Pharmaceuticals" },
  { symbol: "SBILIFE",    yahooSymbol: "SBILIFE.NS",    name: "SBI Life Insurance Company Ltd.", sector: "Insurance" },
  { symbol: "HDFCLIFE",   yahooSymbol: "HDFCLIFE.NS",   name: "HDFC Life Insurance Company Ltd.",sector: "Insurance" },
  { symbol: "BAJAJ-AUTO", yahooSymbol: "BAJAJ-AUTO.NS", name: "Bajaj Auto Ltd.",                 sector: "Automobile" },
  { symbol: "EICHERMOT",  yahooSymbol: "EICHERMOT.NS",  name: "Eicher Motors Ltd.",              sector: "Automobile" },
  { symbol: "HEROMOTOCO", yahooSymbol: "HEROMOTOCO.NS", name: "Hero MotoCorp Ltd.",              sector: "Automobile" },
  { symbol: "BRITANNIA",  yahooSymbol: "BRITANNIA.NS",  name: "Britannia Industries Ltd.",       sector: "FMCG" },
  { symbol: "TECHM",      yahooSymbol: "TECHM.NS",      name: "Tech Mahindra Ltd.",              sector: "IT Services" },
  { symbol: "INDUSINDBK", yahooSymbol: "INDUSINDBK.NS", name: "IndusInd Bank Ltd.",              sector: "Banking" },
  { symbol: "APOLLOHOSP", yahooSymbol: "APOLLOHOSP.NS", name: "Apollo Hospitals Enterprise Ltd.",sector: "Healthcare" },
  { symbol: "SHREECEM",   yahooSymbol: "SHREECEM.NS",   name: "Shree Cement Ltd.",               sector: "Cement" },
  
 
];

export function findStock(symbol) {
  return STOCKS.find(s => s.symbol === symbol.toUpperCase());
}
