const projects = [
 {id:'gold',field:'Public finance',title:'Sovereign Gold Bonds, Oil Bonds and India’s Fiscal Accounts',mentor:'Alok Ranjan',question:'What did it cost the Indian government to borrow in gold?',result:'Across 21 matured tranches, the estimated annual borrowing cost was 15.0%, compared with a matched benchmark yield of 7.1%. This assumes investors held every unit to maturity.',steps:[
 ['Instruments','I examined 67 sovereign gold bond tranches and 17 oil bonds. The gold bonds link redemption payments to gold prices.'],
 ['Benchmark','I matched conventional government securities by issue date, maturity and proceeds to estimate the alternative cost of borrowing.'],
 ['Redemption','For matured bonds I used actual redemption prices. For future payments I simulated 100,000 gold price paths.'],
 ['Fiscal cost','Under a separate scenario with flat gold prices after March 2026, I estimated excess SGB costs of ₹77,258 crore in March 2026 terms. This is a conditional estimate, not a realised loss.']]},
 {id:'risk',field:'Quantitative finance',title:'Global Risk Factors and Equity Volatility in India and the US',mentor:'T. V. Ramanathan',question:'How well can global risk factors forecast equity volatility across two markets?',result:'For the NIFTY 50, adding a daily index of global stress to a fat-tailed GARCH model improved the risk forecast. For the S&P 500 it did not.',steps:[
 ['Markets','I mapped 363 Indian and 479 US stocks to 14 global series including oil, metals, currencies, interest rates and the VIX.'],
 ['Forecasts','I compared 11 volatility models on observations held out from model fitting.'],
 ['Stress tests','I evaluated the forecasts across eleven historical crises and 20 simulated scenarios in each market.'],
 ['Backtest','Adjusting exposure in the backtest reduced maximum drawdown from 62% to 49% for the NIFTY 50 and from 54% to 24% for the S&P 500 relative to holding each index. These are historical simulations.']]},
 {id:'health',field:'Health economics',title:'Out-of-Pocket Healthcare Expenditure',mentor:'T. V. Ramanathan',question:'How do insurance and provider choice relate to household healthcare spending?',result:'Insured households had 53% higher estimated odds of catastrophic spending. The association alone cannot tell us whether insurance caused the difference.',steps:[
 ['Households','The analysis covers more than 50,000 households and over 11 million data points.'],
 ['Variables','I examined insurance coverage, provider choice and household characteristics alongside healthcare expenses.'],
 ['Prediction','I used LASSO regression to identify predictors of catastrophic spending. Private facility use was a key predictor.'],
 ['Evaluation','The model achieved an area under the ROC curve of 0.73. This measures discrimination between outcomes, not the percentage classified correctly.']]}
];
const posts=[]
