import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

# Load model
model = models.resnet18()
model.fc = nn.Linear(model.fc.in_features, 3)  # 3 classes
model.load_state_dict(torch.load("model/agrodoc_model.pth", map_location="cpu"))
model.eval()

# Class names in order of training folders
classes = ["tomato_healthy_leaf", "tomato_leaf_blight", "tomato_leaf_curl"]

# Transform
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

def predict(image_path):
    image = Image.open(image_path).convert("RGB")
    img_tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        outputs = model(img_tensor)
        _, predicted = torch.max(outputs, 1)

    return classes[predicted.item()]
