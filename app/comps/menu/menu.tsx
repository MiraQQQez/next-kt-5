import React from 'react';
import Link from 'next/link';

export default function Menu(): React.ReactElement {
	return (
		<>
			<Link href="/">home</Link>
			<Link href="/about">about</Link>
			<Link href="/price">price</Link>
			<Link href="/contacts">contacts</Link>
			<Link href="/products">products</Link>
		</>
	);
}
