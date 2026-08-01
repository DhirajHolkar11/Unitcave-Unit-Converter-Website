export default {
  name: "topicGroup",
  title: "Topic Group",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Group Title",
      type: "string",
      validation: Rule => Rule.required()
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title"
      },
      validation: Rule => Rule.required()
    },
    {
      name: "subject",
      title: "Subject",
      type: "reference",
      to: [{ type: "subject" }],
      weak:true,
      validation: Rule => Rule.required()
    },
    {
      name: "order",
      title: "Order",
      type: "number"
    }
  ]
};