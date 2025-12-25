// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {cryptocurrencyDetails} = props
  const {usdValue, euroValue, currencyName, currencyLogoUrl} =
    cryptocurrencyDetails

  return (
    <li className="crypto-item-con">
      <div>
        <img src={currencyLogoUrl} alt={currencyName} />
        <p className="name">{currencyName}</p>
      </div>
      <div>
        <p className="usdValue">{usdValue}</p>
        <p className="euroValue">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
