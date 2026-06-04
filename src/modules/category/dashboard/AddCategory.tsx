"use client";
import InputField from "@/components/shared/form/InputField";
import SingleSelectSearch from "@/components/shared/form/SingleSelectSearch";
import SubmitButton from "@/components/shared/form/SubmitButton";
import { IModal } from "@/types/share-component.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { COMMON_STATUS_OPTIONS } from "@/constants/common.constants";
import SingleMediaInput from "@/components/shared/form/fileFields/SingleMediaInput";
import { CategoryFormData, categorySchema } from "../schemas/category.schema";
import { usePost } from "@/hooks/api/usePost";
import useAdminCategory from "../hooks/useAdminCategory";
import { API } from "@/constants/api.constants";

export default function AddCategory({ setOpen, refetch }: IModal) {
  const { rootCategories, rootCategoryLoading } = useAdminCategory();

  const { control, trigger, handleSubmit } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
  });

  const { mutate: addCategory, isPending } = usePost(
    API.CATEGORY.CREATE,
    () => {
      setOpen?.(false);
      refetch?.();
    },
  );

  const onSubmit: SubmitHandler<CategoryFormData> = (data) => {
    const formData = new FormData();

    // 1. Append text fields
    formData.append("name", data.categoryName);
    formData.append("status", data.status || "ACTIVE");

    if (data.parentId) {
      formData.append("parentId", data.parentId.toString());
    }

    if (data.image instanceof File) {
      formData.append("bannerImage", data.image);
    }
    addCategory(formData);
  };
  return (
    <section className="p-6 flex flex-col gap-4 w-full">
      <p className="text-xl font-semibold text-white tracking-tight">Add Category</p>
      <div className="divider-glow mb-1" />
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <InputField
          labelName="Category Name"
          name="categoryName"
          placeholderText="Enter category name..."
          control={control}
          trigger={trigger}
          isRequired
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SingleSelectSearch
            labelName="Root Category"
            name="parentId"
            control={control}
            options={rootCategories}
            isLoading={rootCategoryLoading}
          />
          <SingleSelectSearch
            labelName="Status"
            name="status"
            control={control}
            options={[...COMMON_STATUS_OPTIONS]}
          />
        </div>
        <SingleMediaInput
          name="image"
          label="Image"
          control={control}
          maxFileSize={5 * 1024 * 1024} // 5MB
          acceptedFileTypes={["image/*"]} // Only images
        />
        <div className="flex items-end justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen?.(false)}
            className="btn-glass-outline rounded-xl px-5 py-2.5 text-sm"
          >
            Cancel
          </button>
          <SubmitButton
            submitTitle="Add Category"
            isPending={isPending}
            buttonWidth="w-fit"
          />
        </div>
      </form>
    </section>
  );
}
