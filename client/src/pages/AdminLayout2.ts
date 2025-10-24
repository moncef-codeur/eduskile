Text file: AdminLayout.tsx
Latest content with line numbers:
101	                <Icon className="h-4 w-4" />
102	                {sidebarOpen && <span className="ml-3">{item.label}</span>}
103	              </Button>
104	            );
105	          })}
106	        </nav>
107	
108	        <div className="p-4 border-t border-gray-800">
109	          <Button
110	            variant="ghost"
111	            className="w-full justify-start text-white hover:bg-gray-800"
112	            onClick={handleLogout}
113	          >
114	            <LogOut className="h-4 w-4" />
115	            {sidebarOpen && <span className="ml-3">Déconnexion</span>}
116	          </Button>
117	        </div>
118	      </aside>
119	
120	      {/* Main Content */}
121	      <main className="flex-1 overflow-auto">
122	        <div className="p-8">{children}</div>
123	      </main>
124	    </div>
125	  );
126	}
127	
128	