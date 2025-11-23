// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {galleryDetails, updateImage, isActive} = props
  const {id, thumbnailUrl, thumbnailAltText} = galleryDetails

  const image = isActive ? `imagee a` : 'imagee'

  const showImage = () => {
    updateImage(id)
  }

  return (
    <li className="liCon">
      <button type="button" className="but" onClick={showImage}>
        <img src={thumbnailUrl} alt={thumbnailAltText} className={image} />
      </button>
    </li>
  )
}

export default ThumbnailItem
