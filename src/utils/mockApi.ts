/**
 * 模拟API工具模块
 */

// 模拟上传图片的函数
export const uploadPictureUsingPost = async (params: any, headers: any, file: File): Promise<any> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 模拟上传成功响应
  return {
    data: {
      code: 0,
      data: URL.createObjectURL(file),
      message: '上传成功'
    }
  };
};

// 模拟编辑图片的函数
export const editPictureUsingPost = async (data: any): Promise<any> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 模拟编辑成功响应
  return {
    data: {
      code: 0,
      data: true,
      message: '编辑成功'
    }
  };
};