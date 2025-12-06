<template>
  <div class="picture-upload">
    <a-upload list-type="picture-card" :show-upload-list="false" :custom-request="handleUpload"
      :before-upload="beforeUpload">
      <img v-if="pictureUrl" :src="pictureUrl" alt="avatar" />
      <div v-else>
        <loading-outlined v-if="loading"></loading-outlined>
        <plus-outlined v-else></plus-outlined>
        <div class="ant-upload-text">点击或拖拽上传图片</div>
      </div>
    </a-upload>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'

const props = defineProps({
  picture: {
    type: String,
    default: null
  },
  onSuccess: {
    type: Function,
    default: null
  }
})

const emit = defineEmits(['update:picture'])

const loading = ref(false)
const pictureUrl = ref(props.picture || null)

// 监听props.picture变化
watch(() => props.picture, (newPicture) => {
  pictureUrl.value = newPicture || null
})

/**
 * 上传图片模拟函数
 * @param param0 
 */
const handleUpload = async ({ file }) => {
  loading.value = true

  // 模拟上传过程
  setTimeout(() => {
    // 模拟上传成功
    pictureUrl.value = URL.createObjectURL(file)
    const newPicture = pictureUrl.value

    // 触发更新事件
    emit('update:picture', newPicture)

    // 调用onSuccess回调
    if (props.onSuccess) {
      props.onSuccess(newPicture)
    }

    loading.value = false
  }, 1000)
}

/**
 * 上传前的校验
 * @param file
 */
const beforeUpload = (file) => {
  // 校验图片格式
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
  if (!isJpgOrPng) {
    message.error('不支持上传该格式的图片，推荐 jpg 或 png')
  }
  // 校验图片大小
  const isLt6M = file.size / 1024 / 1024 < 6
  if (!isLt6M) {
    message.error('不能上传超过 6M 的图片')
  }

  return isJpgOrPng && isLt6M
}
</script>

<style scoped>
.picture-upload :deep(.ant-upload) {
  width: 100% !important;
  height: 100% !important;
  min-width: 152px;
  min-height: 152px;
}

.picture-upload img {
  max-width: 100%;
  max-height: 480px;
}

.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}

.ant-upload-select-picture-card .ant-upload-text {
  margin-top: 8px;
  color: #666;
}
</style>