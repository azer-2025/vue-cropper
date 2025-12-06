<template>
  <div id="addPicturePage">
    <a-tabs v-model:activeKey="uploadType">
      <a-tab-pane key="file" tab="文件上传">
        <!-- 图片上传组件 -->
        <PictureUpload :picture="picture" :onSuccess="onSuccess" />
      </a-tab-pane>
    </a-tabs>
    <!-- 图片编辑 -->
    <div v-if="showImageCropper" class="edit-bar">
      <a-space size="middle">
        <a-button :icon="h(EditOutlined)" @click="doEditPicture">编辑图片</a-button>
      </a-space>
      <ImageCropper ref="imageCropperRef" :imageUrl="picture" :onSuccess="onSuccess" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { h, ref, watch } from 'vue'
import PictureUpload from './components/PictureUpload.vue'
import ImageCropper from './components/ImageCropper.vue'
import { EditOutlined } from '@ant-design/icons-vue'

const picture = ref<string | null>()
const uploadType = ref<'file' | 'url'>('file')
const imageCropperRef = ref()
const showImageCropper = ref(false)
// 监听图片变化，在变化时先卸载再重新加载组件
watch(picture, () => {
  showImageCropper.value = false
  setTimeout(() => {
    showImageCropper.value = true
  }, 0)
})

/**
 * 图片上传成功
 * @param newPicture
 */
const onSuccess = (newPicture: string) => {
  picture.value = newPicture
}

// 编辑图片
const doEditPicture = async () => {
  imageCropperRef.value?.openModal()
}

</script>

<style scoped>
#addPicturePage {
  max-width: 720px;
  margin: 0 auto;
}

#addPicturePage .edit-bar {
  text-align: center;
  margin: 16px 0;
}
</style>