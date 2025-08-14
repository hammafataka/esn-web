import styled from 'styled-components';

import React from 'react';

/*hiding spin box*/
const Input = styled.input`
	/* For Chrome, Safari, Edge, Opera */

	&::-webkit-outer-spin-button,
	&::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	/* For Firefox */
	-moz-appearance: textfield;
`;
const NumberInput = () => {
	return <Input />;
};

export default NumberInput;
