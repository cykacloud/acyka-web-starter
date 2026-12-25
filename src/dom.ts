type Child = Node | string | null | undefined | false;

/** An element with what goes in it. Text stays text: nothing here reads a name as markup. */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: Child[]) {
	const node = Object.assign(document.createElement(tag), props);
	node.append(...children.filter((one): one is Node | string => Boolean(one)));
	return node;
}
