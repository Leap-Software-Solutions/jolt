export type AttachmentSize = 'sm' | 'default';

export type AttachmentItem = {
	/** Stable attachment identifier. */
	id: string;
	/** File name. */
	name: string;
	/** File size in bytes. */
	size?: number;
	/** MIME type or file type. */
	type?: string;
	/** Destination URL. */
	href?: string;
	/** Source used for the preview. */
	previewSrc?: string;
	/** Source used for the thumbnail. */
	thumbnailSrc?: string;
	/** Alternative text for the image. */
	alt?: string;
	/** Text content for text attachments. */
	content?: string;
};
