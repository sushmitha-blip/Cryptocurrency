// Write your JS code here
import {Component} from 'react'

import CryptocurrencyItem from '../CryptocurrencyItem'

import './index.css'

class CryptocurrenciesList extends Component {
  renderCryptoCurrenciesHeader = () => (
    <div className="list-header">
      <p className="type-of-coin-heading">Coin Type</p>
      <div className="usd-euro-con">
        <p className="usd">USD</p>
        <p className="euro">EURO</p>
      </div>
    </div>
  )

  renderCryptoCurrenciesView = () => {
    const {cryptocurrenciesData} = this.props
    return (
      <div className="cryptocurrency-list-con">
        {this.renderCryptoCurrenciesHeader()}
        <ul className="currency-list">
          {cryptocurrenciesData.map(eachCurrency => (
            <CryptocurrencyItem
              key={eachCurrency.id}
              cryptocurrencyDetails={eachCurrency}
            />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    return (
      <div className="crypto-currency-con">
        <h1 className="heading">Cryptocurrency Tracker</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          alt="cryptocurrency"
        />
        {this.renderCryptoCurrenciesView()}
      </div>
    )
  }
}

export default CryptocurrenciesList
