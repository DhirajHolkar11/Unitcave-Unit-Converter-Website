export default {
  name: "topic",
  title: "Topic",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Topic Title",
      type: "string",
      validation: Rule => Rule.required()
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
      },
      validation: Rule => Rule.required()
    },
    {
      name:"image",
      title:"subject image",
      type:"image",
      options:{
        hotspot:true
      }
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
      name: "group",
      title: "Topic Group",
      type: "reference",
      to: [{ type: "topicGroup" }],
      weak:true,
      validation: Rule => Rule.required()
    },

    {
      name: "order",
      title: "Topic Order",
      type: "number",
      description: "Controls lesson order in sidebar"
    },



  ]
}
