
function Ingredient({symbol,title,description}){
    return(
        <div className="name">
            <div className="ingredient">
                <h3>{symbol}</h3>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </div>
    )
}
function Matching(){
    const matching=[
        {symbol:" ",title:"Fresh Ingredients",description:"Sourcing the finest, freshest and local ingredients for superior taste and quality."},
        {symbol:"",title:"Handcrafted Care",description:"Every item is made with meticulous attention to detail and a genuine passion for baking."},
        {symbol:"",title:"Community Focused",description:"Building strong connections and giving back to the community that supports us."}
    ]
    return(
        <div className="match">
           {matching.map((cat,index)=>(
            <Ingredient
            key={index}
            symbol={cat.symbol}
            title={cat.title}
            description={cat.description}
            />
           ))}
        </div>
    )
}
export default Matching;