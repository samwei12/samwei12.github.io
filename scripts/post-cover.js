/* global hexo */

'use strict';

function renderDefaultGallery(ctx, photos) {
  if (!photos || !photos.length) return '';
  const content = photos.map(photo => `
    <div class="post-gallery-image">
      <img src="${ctx.url_for(photo)}" itemprop="contentUrl">
    </div>`).join('');
  return `<div class="post-gallery" itemscope itemtype="http://schema.org/ImageGallery">
    ${content}
    </div>`;
}

function escapeAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function registerPostCoverHelper() {
  const originalGallery = hexo.extend.helper.get('post_gallery');

  hexo.extend.helper.register('post_gallery', function(photos) {
    if (photos && photos.length) {
      return originalGallery
        ? originalGallery.call(this, photos)
        : renderDefaultGallery(this, photos);
    }

    // 仅在首页列表（.posts-expand，is_index === true）渲染封面预览图；
    // 文章详情页不重复渲染，避免与正文首图重复。
    if (!this.is_index || !this.post || !this.post.cover) {
      return '';
    }

    const coverUrl = String(this.post.cover).trim();
    if (!coverUrl) return '';

    const postHref = escapeAttr(this.url_for(this.post.path));
    const altText = escapeAttr(this.post.cover_alt || this.post.title || '');
    const srcAttr = escapeAttr(this.url_for(coverUrl));

    return (
      `<div class="post-cover">` +
        `<a class="post-cover-link" href="${postHref}" aria-label="${altText}">` +
          `<img class="post-cover-img" src="${srcAttr}" alt="${altText}" loading="lazy" decoding="async">` +
        `</a>` +
      `</div>`
    );
  });
}

hexo.extend.filter.register('after_init', registerPostCoverHelper);
