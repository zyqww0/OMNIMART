// Shows the rating (0 to 5) as stars
function Rating({ value }) {
    const stars = []
    for (let i = 1; i <= 5; i++) {
        let icon = "bi-star"
        if (value >= i) icon = "bi-star-fill"
        else if (value >= i - 0.5) icon = "bi-star-half"
        stars.push(<i key={i} className={`bi ${icon}`}></i>)
    }

    return (
        <span className="rating" title={`${value} out of 5`}>
            {stars} <span className="rating-number">{Number(value).toFixed(1)}</span>
        </span>
    );
}

export default Rating;
