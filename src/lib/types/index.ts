export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & {
	/** Bindable reference to the rendered element. */
	ref?: U | null;
};
