/**
 * 图片优化工具类
 */

/**
 * 压缩图片
 * @param {File} file 原始图片文件
 * @param {number} maxWidth 最大宽度（默认1920）
 * @param {number} quality 压缩质量（0-1，默认0.8）
 * @returns {Promise<Blob>} 压缩后的图片Blob
 */
export const compressImage = (file, maxWidth = 1920, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      const img = new Image()

      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        // 计算压缩后的尺寸
        if (width > maxWidth) {
          height = (maxWidth / width) * height
          width = maxWidth
        }

        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)

        // 转换为Blob
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob)
            } else {
              reject(new Error('图片压缩失败'))
            }
          },
          file.type,
          quality
        )
      }

      img.onerror = () => {
        reject(new Error('图片加载失败'))
      }

      img.src = e.target.result
    }

    reader.onerror = () => {
      reject(new Error('文件读取失败'))
    }

    reader.readAsDataURL(file)
  })
}

/**
 * 转换图片为WebP格式
 * @param {File} file 原始图片文件
 * @param {number} quality 压缩质量（0-1，默认0.8）
 * @returns {Promise<Blob>} WebP格式的图片Blob
 */
export const convertToWebP = (file, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      const img = new Image()

      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)

        // 转换为WebP格式
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob)
            } else {
              reject(new Error('WebP转换失败'))
            }
          },
          'image/webp',
          quality
        )
      }

      img.onerror = () => {
        reject(new Error('图片加载失败'))
      }

      img.src = e.target.result
    }

    reader.onerror = () => {
      reject(new Error('文件读取失败'))
    }

    reader.readAsDataURL(file)
  })
}

/**
 * 获取图片尺寸
 * @param {File} file 图片文件
 * @returns {Promise<{width: number, height: number}>} 图片尺寸
 */
export const getImageSize = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      const img = new Image()

      img.onload = () => {
        resolve({
          width: img.width,
          height: img.height
        })
      }

      img.onerror = () => {
        reject(new Error('图片加载失败'))
      }

      img.src = e.target.result
    }

    reader.onerror = () => {
      reject(new Error('文件读取失败'))
    }

    reader.readAsDataURL(file)
  })
}

/**
 * 生成图片缩略图URL
 * @param {string} url 原始图片URL
 * @param {number} width 缩略图宽度
 * @param {number} height 缩略图高度
 * @returns {string} 缩略图URL
 */
export const getThumbnailUrl = (url, width = 200, height = 200) => {
  if (!url) return ''

  // 如果是本地图片，直接返回
  if (url.startsWith('/') || url.startsWith('.')) {
    return url
  }

  // 如果是远程图片，添加缩略图参数（需要后端支持）
  return `${url}?width=${width}&height=${height}`
}