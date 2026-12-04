type Props = {
  onPrevious: () => void
  onNext: () => void
}

export function SceneNavigation({ onPrevious, onNext }: Props) {
  return (
    <div className="scene-nav">
      <button className="scene-nav__arrow" type="button" onClick={onPrevious} aria-label="Previous room">
        <span aria-hidden="true">←</span>
      </button>
      <button className="scene-nav__arrow" type="button" onClick={onNext} aria-label="Next room">
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
