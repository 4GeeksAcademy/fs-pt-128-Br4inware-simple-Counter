import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import { Digito } from "./Digito";
//create your first component
const Home = ({ count }) => {
	return (
		<div className="d-flex justify-content-center">
			<div className=" containerCounter text-center d-flex row column-gap-1 justify-content-center align-content-center">
				<div className=" flip icon rounded-3 bg-dark col-1 d-flex align-items-center">
					<div className="card-body text-light ">
						<i className="fa-regular fa-clock"></i>
					</div>
				</div>
				<Digito digito={0} />
				<Digito digito={0} />
				<Digito digito={0} />
				<Digito digito={0} />
				<Digito digito={0} />
				<Digito digito={count} />
			</div>
		</div>
	);
};

export default Home;