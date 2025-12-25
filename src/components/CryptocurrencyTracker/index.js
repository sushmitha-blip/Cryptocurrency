// Write your code here
import {Component} from 'react'

import CryptocurrenciesList from '../CryptocurrenciesList'

import Loader from 'react-loader-spinner'
import './index.css'

class CryptocurrencyTracker extends Component {
  state = {
    cryptocurrenciesData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getCryptocurrency()
  }

  getCryptocurrency = async () => {
    const response = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await response.json()

    this.setState({
      cryptocurrenciesData: data.map(eachItem => ({
        currencyName: eachItem.currency_name,
        usdValue: eachItem.usd_value,
        euroValue: eachItem.euro_value,
        id: eachItem.id,
        currencyLogoUrl: eachItem.currency_logo,
      })),
      isLoading: false,
    })
  }

  render() {
    const {isLoading, cryptocurrenciesData} = this.state
    return (
      <div className="app-con">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Rings" color="#ffffff" height={80} width={80} />
          </div>
        ) : (
          <div>
            <CryptocurrenciesList cryptocurrenciesData={cryptocurrenciesData} />
          </div>
        )}
      </div>
    )
  }
}
export default CryptocurrencyTracker
